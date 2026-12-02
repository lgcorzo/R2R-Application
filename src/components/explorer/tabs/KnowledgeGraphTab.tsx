import { EntityResponse, RelationshipResponse } from 'r2r-js';
import React, { useEffect, useRef, useState } from 'react';

import KnowledgeGraphD3 from '@/components/knowledgeGraphD3';

interface KnowledgeGraphTabProps {
  entities: EntityResponse[];
  relationships: RelationshipResponse[];
  loading: boolean;
}

export function KnowledgeGraphTab({
  entities,
  relationships,
  loading,
}: KnowledgeGraphTabProps) {
  const graphContainerRef = useRef<HTMLDivElement>(null);
  const [containerDimensions, setContainerDimensions] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const el = graphContainerRef.current;
    if (!el) return;

    const updateDimensions = () => {
      const width = el.offsetWidth;
      const height = el.offsetHeight;
      if (width > 0 && height > 0) {
        setContainerDimensions({ width, height });
      }
    };

    updateDimensions();

    const observer = new ResizeObserver(updateDimensions);
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [loading]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[550px]">
        <p>Loading knowledge graph...</p>
      </div>
    );
  }

  return (
    <div
      ref={graphContainerRef}
      className="w-full h-[550px] flex items-center justify-center"
    >
      {containerDimensions.width > 0 && (
        <KnowledgeGraphD3
          entities={entities}
          relationships={relationships}
          width={containerDimensions.width}
          height={containerDimensions.height}
          maxNodes={250}
        />
      )}
    </div>
  );
}
