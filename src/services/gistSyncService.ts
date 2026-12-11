import { createFullBackup, validateAndSmartMergeBackup } from './backupService';

export const GIST_FILENAME = 'oposas-tcae-sync.oposas.json';
const GIST_DESCRIPTION = 'OpoSAS Andalucía · TCAE — Sincronización Privada PC/Móvil (SHA-256)';

export interface GistSyncResult {
  ok: boolean;
  gistId?: string;
  syncedAt?: string;
  message: string;
}

function buildGithubHeaders(token: string): HeadersInit {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token.trim()}`,
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json',
  };
}

/**
 * Searches the user's own GitHub Gists to auto-discover an existing OpoSAS sync gist
 * so on the 2nd device (e.g. mobile) the user only needs to paste their Token!
 */
export async function findExistingOpoSASGist(
  token: string,
  fetchImpl: typeof fetch = fetch
): Promise<{ ok: boolean; gistId: string | null; message: string }> {
  if (!token.trim()) {
    return { ok: false, gistId: null, message: 'Introduce primero tu Personal Access Token de GitHub.' };
  }
  try {
    const res = await fetchImpl('https://api.github.com/gists?per_page=50', {
      method: 'GET',
      headers: buildGithubHeaders(token),
    });
    if (res.status === 401 || res.status === 403) {
      return {
        ok: false,
        gistId: null,
        message: 'Token rechazado por GitHub (401/403). Verifica que sea un Token clásico con permiso "gist" activo.',
      };
    }
    if (!res.ok) {
      return { ok: false, gistId: null, message: `Error al consultar GitHub API (${res.status}).` };
    }
    const gists = (await res.json()) as Array<{
      id: string;
      files?: Record<string, { filename?: string }>;
    }>;
    const found = gists.find((g) => Boolean(g.files && g.files[GIST_FILENAME]));
    if (found) {
      return {
        ok: true,
        gistId: found.id,
        message: `Gist privado OpoSAS encontrado automáticamente (ID: ${found.id.slice(0, 8)}...).`,
      };
    }
    return {
      ok: true,
      gistId: null,
      message: 'Token válido. Aún no existe ningún Gist de OpoSAS en tu cuenta; se creará uno SECRETO automáticamente en la primera sincronización.',
    };
  } catch (err) {
    return {
      ok: false,
      gistId: null,
      message: `Sin conexión con GitHub: ${(err as Error).message}`,
    };
  }
}

/**
 * Full 2-Way Smart Sync (Pull -> SHA-256 Verify & Smart Merge -> Push Unified State)
 * Guarantees neither PC nor Mobile ever overwrites or deletes progress made on the other device.
 */
export async function syncTwoWayWithGist(
  token: string,
  existingGistId: string,
  fetchImpl: typeof fetch = fetch
): Promise<GistSyncResult> {
  const cleanToken = token.trim();
  if (!cleanToken) {
    return {
      ok: false,
      message: 'Falta el Token personal de GitHub. Configúralo en Biblioteca y Admin -> Sincronización Nube.',
    };
  }

  let targetGistId = existingGistId.trim();

  try {
    // Step 1: If no Gist ID saved locally yet, check if one already exists in the user's GitHub account
    if (!targetGistId) {
      const discovery = await findExistingOpoSASGist(cleanToken, fetchImpl);
      if (!discovery.ok) {
        return { ok: false, message: discovery.message };
      }
      if (discovery.gistId) {
        targetGistId = discovery.gistId;
      }
    }

    // Step 2: If a Gist exists, PULL remote JSON first and SMART-MERGE into local IndexedDB
    let pullNote = 'Creado nuevo Gist secreto.';
    if (targetGistId) {
      const getRes = await fetchImpl(`https://api.github.com/gists/${encodeURIComponent(targetGistId)}`, {
        method: 'GET',
        headers: buildGithubHeaders(cleanToken),
      });

      if (getRes.status === 404) {
        // Gist was deleted remotely -> recreate cleanly
        targetGistId = '';
      } else if (!getRes.ok) {
        return {
          ok: false,
          message: `No se pudo leer el Gist remoto (HTTP ${getRes.status}). Comprueba tu token y el ID del Gist.`,
        };
      } else {
        const gistData = (await getRes.json()) as {
          files?: Record<string, { content?: string; truncated?: boolean; raw_url?: string }>;
        };
        const fileEntry = gistData.files?.[GIST_FILENAME];
        if (fileEntry) {
          let remoteJson = fileEntry.content || '';
          if (fileEntry.truncated && fileEntry.raw_url) {
            const rawRes = await fetchImpl(fileEntry.raw_url);
            if (rawRes.ok) {
              remoteJson = await rawRes.text();
            }
          }
          if (remoteJson) {
            const mergeRes = await validateAndSmartMergeBackup(remoteJson);
            if (!mergeRes.ok) {
              return { ok: false, message: `Sincronización detenida por seguridad: ${mergeRes.message}` };
            }
            const c = mergeRes.mergedCounts;
            pullNote = c
              ? `Descargados +${c.examsAdded} exámenes y +${c.notesAdded} notas de tus otros dispositivos.`
              : 'Datos remotos fusionados.';
          }
        }
      }
    }

    // Step 3: Create fresh unified SHA-256 backup from local IndexedDB and PUSH back to Secret Gist
    const unifiedBackup = await createFullBackup();
    const serializedBackup = JSON.stringify(unifiedBackup, null, 2);

    const endpoint = targetGistId
      ? `https://api.github.com/gists/${encodeURIComponent(targetGistId)}`
      : 'https://api.github.com/gists';
    const method = targetGistId ? 'PATCH' : 'POST';

    const pushBody = targetGistId
      ? {
          description: GIST_DESCRIPTION,
          files: {
            [GIST_FILENAME]: { content: serializedBackup },
          },
        }
      : {
          description: GIST_DESCRIPTION,
          public: false, // STRICTLY SECRET GIST!
          files: {
            [GIST_FILENAME]: { content: serializedBackup },
          },
        };

    const pushRes = await fetchImpl(endpoint, {
      method,
      headers: buildGithubHeaders(cleanToken),
      body: JSON.stringify(pushBody),
    });

    if (!pushRes.ok) {
      return {
        ok: false,
        message: `Error al subir datos al Gist (HTTP ${pushRes.status}). Verifica que el token tenga marcado el permiso "gist".`,
      };
    }

    const savedGist = (await pushRes.json()) as { id: string };
    const nowIso = new Date().toISOString();

    return {
      ok: true,
      gistId: savedGist.id,
      syncedAt: nowIso,
      message: `Sincronización bidireccional completada (${unifiedBackup.counts.examAttempts} exámenes, ${unifiedBackup.counts.highlights} subrayados). ${pullNote}`,
    };
  } catch (err) {
    return {
      ok: false,
      message: `Fallo de red al sincronizar con GitHub Gist: ${(err as Error).message}`,
    };
  }
}
