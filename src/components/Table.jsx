import React from 'react'

export default function Table({ formData, setFormData }) {
    return (
        <>
            <div class="table-container">
                <h2>User Data</h2>
                <table id="data-table" border="1">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th>Country</th>
                            <th>State</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody id="fetch-data">

                        {
                            formData.length == 0
                            ?
                            <tr>
                                <td colspan="7" style={{ textAlign: 'center' }}>No Data Found</td>
                            </tr>
                            :
                            formData.map((v, i) => {
                                return (
                                    <TableData key={i} data={v} index={i} setFormData={setFormData} formData={formData}/>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}

const TableData = ({ data, index, setFormData, formData }) => {

    const deleteData = (i) => {
        if (confirm ("Are you sure to delete this record ?")){
             const filterData = formData.filter((v, index) => {
                if(i != index){
                    return v;
                }
                
             })

             setFormData([...filterData]);
        }
    }

    return (
        <tr>
            <td>{ index+1 }</td>
            <td>{ data.name }</td>
            <td>{ data.email }</td>
            <td>{ data.mobile_number }</td>
            <td>{ data.country_name }</td>
            <td>{ data.state_name }</td>
            <td><button onClick={ () => deleteData(index) }> Delete </button></td>
        </tr>
    )
}