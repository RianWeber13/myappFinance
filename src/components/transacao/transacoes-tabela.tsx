import {
  LucideIcon,
  ShoppingBasket,
  Car,
  Film,
  DollarSign,
  Heart,
  Wifi,
  Zap,
  Fuel,
  Utensils
} from "lucide-react";


const iconMap: { [key: string]: LucideIcon } = {
  ShoppingBasket,
  Car,
  Film,
  DollarSign,
  Heart,
  Wifi,
  Zap,
  Fuel,
  Utensils
};


interface Transaction {
  id: string;
  description: string;
  type: 'income' | 'expense';
  amount: number;
  bank: { name: string };
  category: {
    icon: string; 
    name: string;
  };
  date: string;
}


interface TransactionTableProps {
  transactions: Transaction[];
}

export function TransactionTable({ transactions }: TransactionTableProps) {

  
  const getIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName];
    
    return IconComponent ? <IconComponent size={20} /> : null;
  };
  
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        width: "100%",
        height: "100%",
      }}
    >
      <h3 style={{color:"var(--text-color)"}}>Transações</h3>
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          width: "100%",
          overflowY: "auto",
          height: "100%",
        }}>
          <table style={{
            borderCollapse: "collapse",
            width: "100%"
          }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)'}}>
                <th></th>
                <th style={{ textAlign: "start", color: "var(--text-muted)", fontWeight: "normal", padding: '0.5rem' }}>Descrição</th>
                <th style={{ textAlign: "start", color: "var(--text-muted)", fontWeight: "normal", padding: '0.5rem' }}>Tipo</th>
                <th style={{ textAlign: "start", color: "var(--text-muted)", fontWeight: "normal", padding: '0.5rem' }}>Valor</th>
                <th style={{ textAlign: "start", color: "var(--text-muted)", fontWeight: "normal", padding: '0.5rem' }}>Banco</th>
                <th style={{ textAlign: "start", color: "var(--text-muted)", fontWeight: "normal", padding: '0.5rem' }}>Data</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(transactions) && transactions.map((transaction) => (
                (
                  <tr key={transaction.id} style={{
                    borderBottom: '1px solid var(--border-color)', // Usar borda em vez de fundo
                  }}>
                    <td style={{ textAlign: "start", fontWeight: "normal", padding: "0.5rem", color: 'var(--text-color)' }}>
                      {getIcon(transaction.category.icon)}
                    </td>
                    <td style={{ textAlign: "start", fontWeight: "normal", padding: "0.5rem", color: 'var(--text-color)' }}>
                      {transaction.description}
                    </td>
                    <td style={{ textAlign: "start", fontWeight: "normal", padding: "0.5rem", color: 'var(--text-color)' }}>
                      {transaction.type === "income" ? "Entrada" : "Saída"}
                    </td>
                    <td style={{ textAlign: "start", fontWeight: "normal", padding: "0.5rem", color: transaction.type === 'income' ? 'green' : 'red' }}>
                      {transaction.amount.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </td>
                    <td style={{ textAlign: "start", fontWeight: "normal", padding: "0.5rem", color: 'var(--text-color)' }}>
                      {transaction.bank.name}
                    </td>
                    <td style={{ textAlign: "start", fontWeight: "normal", padding: "0.5rem", color: 'var(--text-color)' }}>
                      {new Date(transaction.date).toLocaleDateString("pt-BR")}
                    </td>
                  </tr>
                )
              ))}
            </tbody>
          </table>
        </div>
    </div>
  )
}