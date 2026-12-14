import React from 'react';

export function ResolveAiDiagram() {
  return (
    <figure className="diagram">
      <div className="small">Fig. 02 &nbsp; / &nbsp; ResolveAI</div>
      <svg
        viewBox="0 0 340 323"
        role="img"
        aria-labelledby="resolveai-diagram-title"
        fill="none"
      >
        <title id="resolveai-diagram-title">
          ResolveAI retrieval, diagnostics, verification and abstention flow
        </title>
        <defs>
          <marker
            id="resolve-arrow-tip"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path fill="var(--diag-stroke)" d="M0 0 6 3 0 6z" />
          </marker>
        </defs>
        <g
          stroke="var(--diag-stroke)"
          strokeWidth="1.5"
          markerEnd="url(#resolve-arrow-tip)"
        >
          <path d="M170 44v25" />
          <path d="M65 89H30V24H64" />
          <path d="M170 109v25" />
          <path d="M170 174v25" />
          <path d="M170 239v18H78v21" />
          <path d="M170 239v18H262v21" />
        </g>
        <g stroke="var(--diag-stroke)" fill="var(--diag-box-fill)">
          <rect x="65" y="4" width="210" height="40" />
          <rect x="65" y="69" width="210" height="40" />
          <rect x="65" y="134" width="210" height="40" />
          <rect x="65" y="199" width="210" height="40" />
          <rect
            x="5"
            y="278"
            width="146"
            height="40"
            fill="var(--diag-abstain-fill)"
            stroke="var(--diag-abstain-stroke)"
          />
          <rect x="189" y="278" width="146" height="40" />
        </g>
        <text x="170" y="29">
          Retrieve passages
        </text>
        <text transform="translate(19,59) rotate(-90)" className="hint">
          Retry
        </text>
        <text x="170" y="94">
          Grade evidence
        </text>
        <text x="170" y="159">
          Check MCP diagnostics
        </text>
        <text x="170" y="224">
          Draft and verify
        </text>
        <text x="78" y="303">
          Abstain
        </text>
        <text x="262" y="303">
          Return or review
        </text>
      </svg>
      <figcaption>
        Evidence can trigger another search. After checking diagnostics, the
        verifier can withhold an answer. A proposed action can pause for human
        review when that option is enabled.
      </figcaption>
    </figure>
  );
}
