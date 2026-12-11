import React, { useState } from 'react';
import { ChevronDown, ChevronRight, GitBranch } from 'lucide-react';
import { MindMapNode } from '../types/domain';

interface Props {
  node: MindMapNode;
  depth?: number;
}

export const InteractiveMindMap: React.FC<Props> = ({ node, depth = 0 }) => {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = Boolean(node.children && node.children.length > 0);

  const depthColors = [
    'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/80 dark:text-emerald-100',
    'border-sky-500 bg-sky-50 text-sky-950 dark:border-sky-400 dark:bg-sky-950/80 dark:text-sky-100',
    'border-indigo-400 bg-white text-slate-800 dark:border-indigo-400 dark:bg-slate-800 dark:text-slate-100',
    'border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-200',
  ];
  const colorClass = depthColors[Math.min(depth, depthColors.length - 1)];

  return (
    <div className={`${depth > 0 ? 'ml-5 pl-4 border-l-2 border-slate-300 dark:border-slate-700 mt-3' : ''}`}>
      <div
        onClick={() => hasChildren && setExpanded(!expanded)}
        className={`inline-flex items-start gap-2.5 px-4 py-2.5 rounded-xl border-l-4 shadow-sm transition ${colorClass} ${
          hasChildren ? 'cursor-pointer hover:shadow-md' : ''
        }`}
      >
        {hasChildren ? (
          <span className="mt-0.5 text-slate-600 dark:text-slate-300">
            {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </span>
        ) : (
          <GitBranch className="w-4 h-4 mt-0.5 opacity-60 shrink-0" />
        )}
        <div>
          <div className="font-bold text-sm md:text-base">{node.label}</div>
          {node.detail && <div className="text-xs md:text-sm opacity-90 mt-0.5">{node.detail}</div>}
        </div>
      </div>

      {hasChildren && expanded && (
        <div className="space-y-2">
          {node.children!.map((child) => (
            <InteractiveMindMap key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};
