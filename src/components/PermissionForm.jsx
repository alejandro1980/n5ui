import { useState, useEffect } from "react";

export default function PermissionForm({ selected, onSubmit }) {
  const [employeeName, setEmployeeName] = useState("");
  const [employeeLastName, setEmployeeLastName] = useState("");
  const [permissionTypeId, setPermissionTypeId] = useState(1);

  useEffect(() => {
  if (selected) {
    setEmployeeName(selected.employeeName);
    setEmployeeLastName(selected.employeeLastName);
-   setPermissionTypeId(selected.permissionTypeId);
+   setPermissionTypeId(selected.permissionType?.id);
  } else {
    setEmployeeName("");
    setEmployeeLastName("");
    setPermissionTypeId(1);
  }
}, [selected]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      ...(selected && { Id: selected.id }),

      EmployeeName: employeeName,
      EmployeeLastName: employeeLastName,
      PermissionTypeId: parseInt(permissionTypeId)
    };

    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Employee Name"
        value={employeeName}
        onChange={(e) => setEmployeeName(e.target.value)}
      />

      <input
        placeholder="Employee Last Name"
        value={employeeLastName}
        onChange={(e) => setEmployeeLastName(e.target.value)}
      />

      <select
        value={permissionTypeId}
        onChange={(e) => setPermissionTypeId(e.target.value)}
      >
        <option value={1}>admin</option>
        <option value={2}>manager</option>
        <option value={3}>user</option>
      </select>

      <button type="submit" style={{ marginTop: 10 }}>
        {selected ? "Modify" : "Request"}
      </button>
    </form>
  );
}