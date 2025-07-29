import { useState } from 'react';
import districts from '../../../public/data/districsData.json';
import upazilas from '../../../public/data/upazilaData.json';
import axios from 'axios';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const SearchPage = () => {
  const [selectedBlood, setSelectedBlood] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedUpazila, setSelectedUpazila] = useState('');
  const [filteredUpazilas, setFilteredUpazilas] = useState([]);
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);

  // Handle district select and filter upazilas
  const handleDistrictChange = (e) => {
    const districtId = e.target.value;
    setSelectedDistrict(districtId);
    setSelectedUpazila('');

    const matched = upazilas.filter(
      (upazila) => upazila.district_id === districtId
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
      setDonors(res.data);
    } catch (err) {
      console.error(err);
      alert('Error fetching donors');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Find Blood Donors</h2>

      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
      >
        {/* Blood Group */}
        <select
          className="border px-4 py-2"
          value={selectedBlood}
          onChange={(e) => setSelectedBlood(e.target.value)}
        >
          <option value="">Select Blood Group</option>
          {bloodGroups.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>

        {/* District */}
        <select
          className="border px-4 py-2"
          value={selectedDistrict}
          onChange={handleDistrictChange}
        >
          <option value="">Select District</option>
          {districts.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        {/* Upazila */}
        <select
          className="border px-4 py-2"
          value={selectedUpazila}
          onChange={(e) => setSelectedUpazila(e.target.value)}
        >
          <option value="">Select Upazila</option>
          {filteredUpazilas.map((u) => (
            <option key={u.id} value={u.name}>
              {u.name}
            </option>
          ))}
        </select>

        {/* Search Button */}
        <button
          type="submit"
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Search
        </button>
      </form>

      {/* Results */}
      {loading && <p>Loading donors...</p>}

      {!loading && donors.length > 0 && (
        <div className="grid gap-4">
          {donors.map((donor) => (
            <div
              key={donor._id}
              className="border p-4 rounded shadow flex flex-col md:flex-row justify-between"
            >
              <div>
                <h3 className="font-semibold text-lg">{donor.name}</h3>
                <p>Blood Group: <span className="font-medium">{donor.bloodGroup}</span></p>
                <p>
                  Location: {donor.district}, {donor.upazila}
                </p>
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
