function Tooltip({ children, label }) {
  return (
    <span className="tooltip-wrap">
      {children}
      <span className="tooltip-label" role="tooltip">
        {label}
      </span>
    </span>
  );
}

export default Tooltip;
