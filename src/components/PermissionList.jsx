export default function PermissionList({ permissions, onEdit }) {
  return (
    <table border="1" width="100%">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Apellido</th>
          <th>Tipo</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {permissions.map(p => (
          <tr key={p.id}>
            <td>{p.employeeName}</td>
            <td>{p.employeeLastName}</td>
            <td>{p.permissionTypeId}</td>
            <td>
              <button onClick={() => onEdit(p)}>Editar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}