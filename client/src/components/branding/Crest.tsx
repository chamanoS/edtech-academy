
interface CrestProps {
  small?: boolean;
}

function Crest({ small = false }: CrestProps) {
  return (
    <div
      className={`crest ${small ? 'crest-small' : ''}`}
      aria-label="Cham​​ano EdTech Academy C crest"
    >
      <svg
        viewBox="0 0 64 72"
        role="img"
        aria-hidden="true"
      >
        <path
          d="M32 3 57 12v22c0 16-10 27-25 35C17 61 7 50 7 34V12L32 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />

        <path
          d="M43 22a17 17 0 1 0 0 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />

        <path
          d="M44 22h-7"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default Crest;
