import { useState, useContext } from 'react';
import districts from '../../../public/data/districsData.json';
import upazilas from '../../../public/data/upazilaData.json';
import axios from 'axios';
import { ThemeContext } from '../../context/ThemeContext';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const SearchPage = () => {
  const { theme } = useContext(ThemeContext);

  const [selectedBlood, setSelectedBlood] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedUpazila, setSelectedUpazila] = useState('');
  const [filteredUpazilas, setFilteredUpazilas] = useState([]);
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);

  // Handle district change and filter upazilas
  const handleDistrictChange = (e) => {
    const districtId = e.target.value;
    setSelectedDistrict(districtId);
    setSelectedUpazila('');
    const matched = upazilas.filter(
      (u) => u.district_id === districtId
    );
    setFilteredUpazilas(matched);
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!selectedBlood || !selectedDistrict || !selectedUpazila) {
      alert('Please fill all the fields');
      return;
    }

     try {
    setLoading(true);
    const res = await axios.get('/search-donors', {
      params: {
        bloodGroup: selectedBlood,
        districtId: selectedDistrict,
        upazilaName: selectedUpazila,
      },
    });

    // Ensure array
    if (Array.isArray(res.data)) {
      setDonors(res.data);
    } else if (res.data && typeof res.data === 'object') {
      // If single object returned, wrap in array
      setDonors([res.data]);
    } else {
      setDonors([]);
    }
  } catch (err) {
    console.error(err);
    alert('Error fetching donors');
  } finally {
    setLoading(false);
  }
  };

  // Theme classes
  const bg = theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-900';
  const inputBg = theme === 'dark' ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-white text-gray-900 border-gray-300';
  const cardBg = theme === 'dark' ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-white text-gray-900 border-gray-200';

  return (
    <div className={`min-h-screen py-8 px-4 ${bg} transition-colors duration-500`}>
      <h2 className="text-3xl font-bold mb-8 text-center">Find Blood Donors</h2>

      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
      >
        <select
          className={`border px-4 py-2 rounded ${inputBg}`}
          value={selectedBlood}
          onChange={(e) => setSelectedBlood(e.target.value)}
        >
          <option value="">Select Blood Group</option>
          {bloodGroups.map((group) => (
            <option key={group} value={group}>{group}</option>
          ))}
        </select>

        <select
          className={`border px-4 py-2 rounded ${inputBg}`}
          value={selectedDistrict}
          onChange={handleDistrictChange}
        >
          <option value="">Select District</option>
          {districts.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>

        <select
          className={`border px-4 py-2 rounded ${inputBg}`}
          value={selectedUpazila}
          onChange={(e) => setSelectedUpazila(e.target.value)}
        >
          <option value="">Select Upazila</option>
          {filteredUpazilas.map((u) => (
            <option key={u.id} value={u.name}>{u.name}</option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </form>

      {/* Results */}
      {loading && <p className="text-center">Loading donors...</p>}

      {!loading && donors.length > 0 && (
        <div className="grid gap-4">
          {donors.map((donor) => (
            <div
              key={donor._id}
              className={`flex flex-col md:flex-row justify-between p-4 rounded-lg shadow-md ${cardBg} transition`}
            >
              <div>
                <h3 className="font-semibold text-lg">{donor.name}</h3>
                <p>Blood Group: <span className="font-medium">{donor.bloodGroup}</span></p>
                <p>Location: {donor.district}, {donor.upazila}</p>
              </div>
              <div className="mt-2 md:mt-0">
                <p>Status: {donor.status}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && donors.length === 0 && (
        <p className="text-center text-gray-500">No donors found. Try different filters.</p>
      )}
    </div>
  );
};

export default SearchPage;
