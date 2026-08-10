interface PlusIconProps {
  className?: string;
}

const PlusIcon = ({ className }: PlusIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

export default PlusIcon;
