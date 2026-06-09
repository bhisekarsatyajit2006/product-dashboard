// src/components/ListView.jsx
import { useNavigate } from 'react-router-dom';

const ListView = ({ products }) => {
  const navigate = useNavigate();

  const handleRowClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div style={styles.tableContainer}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Thumbnail</th>
            <th>Title</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} onClick={() => handleRowClick(product.id)} style={styles.row} className="list-row">
              <td style={styles.imgCell}>
                <img src={product.thumbnail} alt={product.title} style={styles.thumbnail} />
              </td>
              <td>{product.title}</td>
              <td>{product.brand}</td>
              <td>${product.price.toFixed(2)}</td>
              <td>{product.rating.toFixed(1)} ⭐</td>
              <td>{product.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  tableContainer: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden' },
  row: { cursor: 'pointer', borderBottom: '1px solid #ddd', transition: 'background 0.2s' },
  imgCell: { width: '60px' },
  thumbnail: { width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' },
};

// Add hover style (can be added via CSS or inline with onMouseEnter)
export default ListView;