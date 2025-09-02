import React from 'react';


interface CategoryProps {
  categories: {
    id: string;
    icon: React.ElementType; 
    name: string;
    quantity: number;
    amount: number;
  }[]
}

export function Category(props: CategoryProps) {
  const { categories } = props;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        maxWidth: "350px",
        width: "100%",
        height: "100%",
      }}
    >
      <h3 style={{color: "var(--text-color)"}}>Categorias</h3>
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          padding: "1rem",
          backgroundColor: "var(--card-bg)",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
          overflowY: "auto",
          height: "100%",
        }}>
          {Array.isArray(categories) && categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={cat.id}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: "1rem",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.5rem 1rem",
                  borderRadius: "0.5rem",
                  backgroundColor: "var(--hover-bg)",
                }}
              >
                <div style={{ display: "flex", gap: "1rem", alignItems: "center", color: 'var(--text-color)' }}>
                  {IconComponent && <IconComponent size={20} />}
                  <span>{cat.name}</span>
                </div>
                <div style={{
                  display: 'flex', 
                  gap: '1rem', 
                  alignItems: 'center', 
                  color: 'var(--text-muted)'
                }}>
                  <span style={{ width: '35px', textAlign: 'center' }}>{cat.quantity}x</span>
                  <span style={{
                    fontWeight: 'bold', 
                    color: 'var(--text-color)',
                    width: '100px', // Adicionado para alinhar o valor
                    textAlign: 'right' // Adicionado para alinhar o valor
                  }}>
                    {cat.amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
    </div>
  )
}