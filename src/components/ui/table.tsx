import type { ReactNode } from "react";

interface TableProps {
  children: ReactNode;
  className?: string;
  /** rendered below the scrollable table — stays fixed during horizontal scroll */
  footer?: ReactNode;
}

interface TableHeaderProps {
  children: ReactNode;
  className?: string;
}

interface TableBodyProps {
  children: ReactNode;
  className?: string;
}

interface TableRowProps {
  children: ReactNode;
  className?: string;
}

interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  children?: ReactNode;
  isHeader?: boolean;
  className?: string;
}

const Table: React.FC<TableProps> = ({ children, className, footer }) => {
  return (
    <div className="rounded-lg border border-gray-200">
      <div className="overflow-x-auto">
        <table className={`min-w-full bg-white dark:bg-gray-900 ${className}`}>{children}</table>
      </div>
      {footer}
    </div>
  );
};

const TableHeader: React.FC<TableHeaderProps> = ({ children, className }) => {
  return <thead className={`border-b bg-[#ECF3FF] border-gray-200 ${className}`}>{children}</thead>;
};

const TableBody: React.FC<TableBodyProps> = ({ children, className }) => {
  return <tbody className={className}>{children}</tbody>;
};

const TableRow: React.FC<TableRowProps> = ({ children, className }) => {
  return <tr className={className}>{children}</tr>;
};

const TableCell: React.FC<TableCellProps> = ({
  children,
  isHeader = false,
  className = "",
  ...props
}) => {
  const CellTag = isHeader ? "th" : "td";
  return (
    <CellTag className={`border-b p-5 border-gray-200 ${className}`} {...props}>
      {children}
    </CellTag>
  );
};

export { Table, TableBody, TableCell, TableHeader, TableRow };
