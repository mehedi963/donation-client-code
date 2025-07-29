import useAuth from '../../../hooks/useAuth'

import coverImg from '../../../assets/images/cover.jpg'
import useRole from '../../../hooks/userRole'
import LoadingSpinner from '../../../components/Shared/LoadingSpinner'
import { useEffect, useState } from 'react'
import useAxiosSecure from '../../../hooks/useAxiosSecure'
import toast from 'react-hot-toast'

const Profile = () => {
  const { user } = useAuth()
  const [role, isRoleLoading] = useRole()
  const axiosSecure = useAxiosSecure()
  const [userData, setUserData] = useState([])
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({})
const [districts, setDistricts] = useState([])
      const [upazilasData, setUpazilasData] = useState([])


      // Load districts & upazilas from public folder
      useEffect(() => {
        fetch('/districts.json')
          .then(res => res.json())
          .then(data => {
            console.log(data);
            const distData = data.find(item => item.name === 'districts' && item.type === 'table')?.data || []
            console.log(distData);
            setDistricts(distData)
          })
    
        fetch('/upazilas.json')
          .then(res => res.json())
          .then(data => {
            const upazilaTable = data.find(item => item.name === 'upazilas' && item.type === 'table')
            const upazilaData = upazilaTable?.data || []
            console.log(upazilaData);
            setUpazilasData(upazilaData)
          })
      }, [])


  useEffect(() => {
    if (user?.email) {
      axiosSecure.get(`/user/${user.email}`).then(res => {
        setUserData(res.data)
        setFormData(res.data)
      })
    }
  }, [user, axiosSecure])

  if (!userData || isRoleLoading) return <LoadingSpinner />

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }
   

  const handleEdit = () => setIsEditing(true)

  const handleSave = async () => {
    try {
      await axiosSecure.patch(`/user/${user.email}`, {
        name: formData.name,
        image: formData.image,
        district: formData.district,
        upazila: formData.upazila,
        bloodGroup: formData.bloodGroup,
      })
      toast.success("Profile data to be updated")
      setUserData(formData)
      setIsEditing(false)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="max-w-3xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">My Profile</h2>
        {!isEditing ? (
          <button onClick={handleEdit} className="px-4 py-2 bg-lime-500 text-white rounded hover:bg-lime-700">
            Edit
          </button>
        ) : (
          <button onClick={handleSave} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700">
            Save
          </button>
        )}
      </div>


      <div className='flex justify-center items-center h-screen mb-5'>
        <div className='bg-white shadow-lg rounded-2xl md:w-4/5 lg:w-3/5'>
          <img
            alt='cover photo'
            src={coverImg}
            className='w-full mb-4 rounded-t-lg h-56'
          />
          <div className='flex flex-col items-center justify-center p-4 -mt-16'>
            <a href='#' className='relative block'>
              <img
                alt='profile'
                src={userData.image ||user.photoURL}
                className='mx-auto object-cover rounded-full h-24 w-24  border-2 border-white '
              />
            </a>

            <p className='p-3 px-5 md:mt-2  text-xs text-white bg-lime-500 rounded-full'>
              {role}
            </p>
            
            <div className='w-full p-2 mt-4 rounded-lg '>
              <div className='grid grid-cols-1 md:grid-cols-2  flex-wrap items-center justify-between text-sm text-gray-600 '>
                <p className='flex flex-col'>
                  Name
                  <span className='font-bold text-black '>
                    {userData.name ||user.displayName}
                  </span>
                </p>
                <p className='flex flex-col'>
                  Email
                  <span className='font-bold text-black '>{user.email}</span>
                </p>
                <p className='flex flex-col'>
                  Blood Group
                  <span className='font-bold text-black '>{userData.bloodGroup}</span>
                </p>
                <p className='flex flex-col'>
                  District
                  <span className='font-bold text-black '>{userData.district}</span>
                </p>
                <p className='flex flex-col'>
                  Upazila
                  <span className='font-bold text-black '>{userData.upazila}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>



      <form className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            name="name"
            value={formData.name || ''}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            value={formData.email || ''}
            disabled
            className="w-full border px-3 py-2 rounded bg-gray-100 cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Avatar URL</label>
          <input
            name="image"
            value={formData.image || ''}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        {/* Blood Group */}
          <div>
            <label className='block mb-2 text-sm'>Blood Group</label>
            <select name='bloodGroup' value={formData.bloodGroup}  disabled={!isEditing} onChange={handleChange} required className='w-full px-3 py-2 border rounded-md bg-gray-200'>
              <option value=''>Select Blood Group</option>
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>

         {/* District & Upazila */}
        <div>
          <label className="label">Recipient District</label>
          <select name="district"  value={formData.recipientDistrict} onChange={handleChange}  disabled={!isEditing}  className="select select-bordered w-full" required>
            <option value="">Select District</option>
            {districts.map((d) => (
              <option key={d.id} value={d.name}>{d.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Recipient Upazila</label>
          <select name="upazila" value={formData.recipientUpazila}  disabled={!isEditing} onChange={handleChange}    className="select select-bordered w-full" required>
            <option value="">Select Upazila</option>
            {upazilasData.map((u) => (
              <option key={u.id} value={u.name}>{u.name}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium">Role</label>
          <input
            value={formData.role || ''}
            disabled
            className="w-full border px-3 py-2 rounded bg-gray-100 cursor-not-allowed"
          />
        </div>
      </form>
    </div>
  )
}


export default Profile

