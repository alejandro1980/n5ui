import { useEffect, useState } from "react";
import { permissionsApi } from "../api/permissionsApi";
import PermissionForm from "../components/PermissionForm";

export default function PermissionsPage() {
  const [permissions, setPermissions] = useState([]);
  const [selected, setSelected] = useState(null);

  const loadPermissions = async () => {
    const res = await permissionsApi.getAll();
    setPermissions(res.data);
  };

  useEffect(() => {
    loadPermissions();
  }, []);

  const handleSubmit = async (data) => {
    // EDIT
    if (data.Id) {
      await permissionsApi.modifyPermission(data);
    }
    // CREATE
    else {
      await permissionsApi.requestPermission(data);
    }

    setSelected(null);
    loadPermissions();
  };

  return (
    <div className="page-container">
  <h2 className="title">Permissions</h2>

  <PermissionForm selected={selected} onSubmit={handleSubmit} />
<ul className="permission-list">
    
      <li  className="permission-item">
        <span className="permission-id">ID</span>
    <span className="permission-name">Name</span>
    <span className="permission-lastname">Last Name</span>
    <span className="permission-type">Permission type</span>
    <span className="permission-type">Action</span>
      </li>
  </ul>
  <ul className="permission-list">
    {permissions.map(p => (
      <li key={p.id} className="permission-item">
        <span className="permission-id">{p.id}</span>
    <span className="permission-name">{p.employeeName}</span>
    <span className="permission-lastname">{p.employeeLastName}</span>
    <span className="permission-type"> {p.permissionType.description}</span>

        <button
          className="edit-button"
          onClick={() => setSelected(p)}
        >
          Edit
        </button>
      </li>
    ))}
  </ul>
</div>
  );
}