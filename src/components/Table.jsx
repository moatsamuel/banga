

function Table() {
  return (
    <div className="row">
        <div className="col">
            <table className="table">
                <thead>
                    <tr>
                        <th>S/N</th>
                        <th>Fullname</th>
                        <th>Email</th>
                        <th>Phone</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>Omosare Omosalo</td>
                        <td>omosa@gmail.com</td>
                        <td>09088</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Ojule Micheal</td>
                        <td>ojumi@gmail.com</td>
                        <td>090419</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default Table