function Attendence() {
  return (
    <div>
      <h1>Attendance Management</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>101</td>
            <td>Mahesh</td>
            <td>Present</td>
          </tr>

          <tr>
            <td>102</td>
            <td>Ravi</td>
            <td>Absent</td>
          </tr>

          <tr>
            <td>103</td>
            <td>Suresh</td>
            <td>Present</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Attendence;