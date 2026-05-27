import React, { useEffect, useState } from 'react'
import axios from 'axios'
function Employee() {

  const [employees, setEmployee] = useState([])

  const [showForm, setShowForm] = useState(false)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    role: '',
    salary: '',
    address: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    console.log(formData)

    // API call here
    try {
      const res = await axios.post(`${api}/employee`, formData)
      const data = res.data;
      console.log(data)

      fetchEmp()

      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        department: '',
        role: '',
        salary: '',
        address: '',
      })
      setShowForm(false)

    } catch (error) {
      console.log(error)
    }
  }
  const api = "http://localhost:8080"


  const fetchEmp = async () => {
    try {
      const res = await axios.get(`${api}/employee`)
      const data = res.data.data
      setEmployee(data)
      console.log('data', data)
    } catch (error) {
      console.log(error)
    }
  }

  const deleteEmp = async (id) => {
    try {
      await axios.delete(`${api}/employee/${id}`)
      fetchEmp()
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    fetchEmp()
  }, [])

  return (
    <div className='bg-gray-950 text-white min-h-screen w-full'>
      <div className='max-w-6xl mx-auto px-4'>

        {/* Header */}
        <div className='flex items-center justify-between pt-14'>
          <h1 className='text-2xl font-bold'>
            Employee Management
          </h1>

          <button
            onClick={() => setShowForm(true)}
            className='border-2 border-white py-2 px-4 rounded-md hover:bg-white hover:text-black duration-300'
          >
            Add New Employee
          </button>
        </div>

        {/* Form Modal */}
        {
          showForm && (
            <div className='fixed inset-0 bg-black/70 flex items-center justify-center z-50'>

              <div className='bg-gray-900 w-full max-w-2xl rounded-xl p-8 relative'>

                {/* Close Button */}
                <button
                  onClick={() => setShowForm(false)}
                  className='absolute top-4 right-4 text-xl'
                >
                  ✕
                </button>

                <h2 className='text-2xl font-bold mb-6'>
                  Add Employee
                </h2>

                <form
                  onSubmit={handleSubmit}
                  className='grid grid-cols-2 gap-4'
                >

                  {/* First Name */}
                  <div>
                    <label className='block mb-2'>
                      First Name
                    </label>

                    <input
                      type='text'
                      name='firstName'
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className='w-full p-3 rounded bg-gray-800 border border-gray-700 outline-none'
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className='block mb-2'>
                      Last Name
                    </label>

                    <input
                      type='text'
                      name='lastName'
                      value={formData.lastName}
                      onChange={handleChange}
                      className='w-full p-3 rounded bg-gray-800 border border-gray-700 outline-none'
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className='block mb-2'>
                      Email
                    </label>

                    <input
                      type='email'
                      name='email'
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className='w-full p-3 rounded bg-gray-800 border border-gray-700 outline-none'
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className='block mb-2'>
                      Phone
                    </label>

                    <input
                      type='number'
                      name='phone'
                      value={formData.phone}
                      onChange={handleChange}
                      className='w-full p-3 rounded bg-gray-800 border border-gray-700 outline-none'
                    />
                  </div>

                  {/* Department */}
                  <div>
                    <label className='block mb-2'>
                      Department
                    </label>

                    <select
                      name='department'
                      value={formData.department}
                      onChange={handleChange}
                      required
                      className='w-full p-3 rounded bg-gray-800 border border-gray-700 outline-none'
                    >
                      <option value=''>Select</option>
                      <option value='HR'>HR</option>
                      <option value='IT'>IT</option>
                      <option value='Finance'>Finance</option>
                      <option value='Sales'>Sales</option>
                      <option value='Marketing'>Marketing</option>
                      <option value='Dev'>Dev</option>
                    </select>
                  </div>

                  {/* Role */}
                  <div>
                    <label className='block mb-2'>
                      Role
                    </label>

                    <input
                      type='text'
                      name='role'
                      value={formData.role}
                      onChange={handleChange}
                      className='w-full p-3 rounded bg-gray-800 border border-gray-700 outline-none'
                    />
                  </div>

                  {/* Salary */}
                  <div>
                    <label className='block mb-2'>
                      Salary
                    </label>

                    <input
                      type='number'
                      name='salary'
                      value={formData.salary}
                      onChange={handleChange}
                      required
                      className='w-full p-3 rounded bg-gray-800 border border-gray-700 outline-none'
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label className='block mb-2'>
                      Address
                    </label>

                    <input
                      type='text'
                      name='address'
                      value={formData.address}
                      onChange={handleChange}
                      className='w-full p-3 rounded bg-gray-800 border border-gray-700 outline-none'
                    />
                  </div>

                  {/* Submit */}
                  <div className='col-span-2 mt-4'>
                    <button
                      type='submit'
                      className='w-full bg-white text-black py-3 rounded font-semibold hover:bg-gray-300 duration-300'
                    >
                      Create Employee
                    </button>
                  </div>

                </form>

              </div>

            </div>
          )
        }
      </div>
      <ShowEmployee
        employees={employees}
        deleteEmp={deleteEmp}
      />
    </div>
  )
}

export default Employee

function ShowEmployee({ employees, deleteEmp }) {
  return (
    <div className="mt-10 overflow-x-auto max-w-7xl mx-auto">

      <table className="w-full border border-gray-700 text-left">

        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="p-4 border border-gray-700">First Name</th>
            <th className="p-4 border border-gray-700">Last Name</th>
            <th className="p-4 border border-gray-700">Email</th>
            <th className="p-4 border border-gray-700">Phone</th>
            <th className="p-4 border border-gray-700">Department</th>
            <th className="p-4 border border-gray-700">Role</th>
            <th className="p-4 border border-gray-700">Salary</th>
            <th className="p-4 border border-gray-700">Address</th>
            <th className="p-4 border border-gray-700">Status</th>
            <th className="p-4 border border-gray-700">Actions</th>
          </tr>
        </thead>

        <tbody>
          {
            employees?.length > 0 ? (
              employees.map((emp) => (
                <tr
                  key={emp._id}
                  className="hover:bg-gray-900 text-white"
                >
                  <td className="p-4 border border-gray-700">
                    {emp.firstName}
                  </td>

                  <td className="p-4 border border-gray-700">
                    {emp.lastName}
                  </td>

                  <td className="p-4 border border-gray-700">
                    {emp.email}
                  </td>

                  <td className="p-4 border border-gray-700">
                    {emp.phone}
                  </td>

                  <td className="p-4 border border-gray-700">
                    {emp.department}
                  </td>

                  <td className="p-4 border border-gray-700">
                    {emp.role}
                  </td>

                  <td className="p-4 border border-gray-700">
                    ₹ {emp.salary}
                  </td>

                  <td className="p-4 border border-gray-700">
                    {emp.address}
                  </td>

                  <td className="p-4 border border-gray-700">
                    {
                      emp.isActive ? (
                        <span className="text-green-400">
                          Active
                        </span>
                      ) : (
                        <span className="text-red-400">
                          Inactive
                        </span>
                      )
                    }
                  </td>
                  <td>
                    <div className='flex items-center gap-3'>
                      <button onClick={() => deleteEmp(emp._id)} className='bg-red-600 text-white'>Delete</button>
                      {/* <button className='bg-blue-600 text-white'>Update</button> */}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="10"
                  className="text-center p-6 text-gray-400"
                >
                  No Employees Found
                </td>
              </tr>
            )
          }
        </tbody>

      </table>

    </div>
  )
}