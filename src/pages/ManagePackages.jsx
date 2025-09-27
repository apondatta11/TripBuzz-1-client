import { AuthContext } from '@/Provider/AuthContext';
import { use, useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import useAxiosSecure from '@/Hooks/useAxiosSecure';

const ManagePackages = () => {
  const { user } = use(AuthContext);
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [editingPackage, setEditingPackage] = useState(null);
  const [loading, setLoading] = useState(true);
  const axiosSecure = useAxiosSecure();

  // useEffect(() => {
  //   if (user?.email) {
  //     axiosSecure.get(`/packages?email=${user.email}`)
  //       .then(res => {
  //         setPackages(res.data);
  //         setLoading(false);
  //       })
  //       .catch(err => {
  //         console.error('Error fetching packages:', err);
  //         setLoading(false);
  //       });
  //   }
  // }, [user, axiosSecure]);

useEffect(() => {
  if (user?.email) {
    const timer = setTimeout(() => {
      setLoading(true);
      
      axiosSecure.get(`/packages?email=${user.email}`)
        .then(res => {
          setPackages(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error fetching packages:', err);
          setLoading(false);
        });
    }, 1000); 

    return () => clearTimeout(timer);
  } else {
    setLoading(false);
  }
}, [user, axiosSecure]);

  const SkeletonLoading = () => (
    <div className="container mx-auto px-4 py-8 min-h-[70vh]"> {/* Same height as main content */}
      <div className="text-center mb-8">
        <div className="h-10 w-80 bg-muted rounded mx-auto mb-4 animate-pulse"></div>
        <div className="h-4 w-60 bg-muted rounded mx-auto animate-pulse"></div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {[...Array(6)].map((_, i) => (
                <th key={i} className="pb-4">
                  <div className="h-4 bg-muted rounded animate-pulse mx-auto w-3/4"></div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, rowIndex) => (
              <tr key={rowIndex} className="border-b border-border">
                {[...Array(6)].map((_, colIndex) => (
                  <td key={colIndex} className="py-4">
                    <div className="h-4 bg-muted rounded animate-pulse mx-auto w-4/5"></div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This will permanently delete the package!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    }).then(result => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/packages/${id}`)
          .then(res => {
            if (res.data.deletedCount > 0) {
              setPackages(prev => prev.filter(pkg => pkg._id !== id));
              Swal.fire('Deleted!', 'Package has been deleted.', 'success');
            }
          })
          .catch(err => {
            console.error('Error deleting package:', err);
            Swal.fire('Error!', 'Failed to delete package.', 'error');
          });
      }
    });
  };

  const handlePackageUpdate = (id, updatedData) => {
    setPackages(prev =>
      prev.map(pkg => (pkg._id === id ? { ...pkg, ...updatedData } : pkg))
    );
  };
  if (loading) {
    return <SkeletonLoading />;
  }

  return (
    <div className="container mx-auto px-4 py-8 min-h-[70vh]"> {/* Same min-height */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          🧳 Manage My Tour Packages
        </h2>
        <p className="text-muted-foreground">
          {packages.length} package{packages.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {packages.length === 0 ? (
        <div className="text-center py-12 min-h-[50vh] flex flex-col justify-center">
          <div className="text-6xl mb-4 text-muted-foreground">🧳</div>
          <h3 className="text-xl font-semibold text-foreground mb-2">No packages found</h3>
          <p className="text-muted-foreground">You haven't created any tour packages yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left pb-4 font-semibold">#</th>
                <th className="text-left pb-4 font-semibold">Tour Name</th>
                <th className="text-left pb-4 font-semibold">Price</th>
                <th className="text-left pb-4 font-semibold">Destination</th>
                <th className="text-left pb-4 font-semibold">Departure</th>
                <th className="text-left pb-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((pkg, index) => (
                <tr key={pkg._id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-4 font-medium">{index + 1}</td>
                  <td className="py-4 font-semibold">{pkg.tourName}</td>
                  <td className="py-4 text-primary font-bold">৳{pkg.price}</td>
                  <td className="py-4">
                    <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-md text-sm">
                      {pkg.destination}
                    </span>
                  </td>
                  <td className="py-4 text-muted-foreground">{pkg.departureDate}</td>
                  <td className="py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedPackage(pkg)}
                        className="px-3 py-1 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90 transition-colors"
                      >
                        View
                      </button>
                      <button
                        onClick={() => setEditingPackage(pkg)}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-md text-sm hover:bg-secondary/90 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(pkg._id)}
                        className="px-3 py-1 bg-destructive text-destructive-foreground rounded-md text-sm hover:bg-destructive/90 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {selectedPackage && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-background border border-border rounded-lg p-6 max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-foreground">{selectedPackage.tourName}</h3>
              <button 
                onClick={() => setSelectedPackage(null)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                ✕
              </button>
            </div>
            
            <img 
              src={selectedPackage.image} 
              alt="Tour" 
              className="rounded-lg mb-4 w-full h-60 object-cover"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-muted p-3 rounded-lg">
                <strong className="text-foreground">Duration:</strong> {selectedPackage.duration}
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <strong className="text-foreground">Departure Date:</strong> {selectedPackage.departureDate}
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <strong className="text-foreground">From:</strong> {selectedPackage.departureLocation}
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <strong className="text-foreground">To:</strong> {selectedPackage.destination}
              </div>
              <div className="bg-primary/10 p-3 rounded-lg">
                <strong className="text-foreground">Price:</strong> ৳{selectedPackage.price}
              </div>
              <div className="bg-secondary/10 p-3 rounded-lg">
                <strong className="text-foreground">Contact:</strong> {selectedPackage.contact}
              </div>
            </div>
            
            <div className="bg-muted p-4 rounded-lg mb-4">
              <strong className="text-foreground">Details:</strong> 
              <p className="mt-2 text-foreground">{selectedPackage.details}</p>
            </div>
            
            <div className="bg-muted p-4 rounded-lg">
              <strong className="text-foreground">Guide Information:</strong>
              <p className="mt-1 text-foreground">{selectedPackage.guideName} | {selectedPackage.guideEmail}</p>
              {selectedPackage.guidePhoto && (
                <img 
                  src={selectedPackage.guidePhoto} 
                  alt="Guide" 
                  className="w-16 h-16 rounded-full mt-2 object-cover"
                />
              )}
            </div>

            <div className="flex justify-end mt-6">
              <button 
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                onClick={() => setSelectedPackage(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {editingPackage && <EditModal />}
    </div>
  );

  function EditModal() {
    const [saving, setSaving] = useState(false);

    const handleSubmit = (e) => {
      e.preventDefault();
      setSaving(true);
      
      const form = e.target;
      const updated = {
        tourName: form.tourName.value,
        image: form.image.value,
        duration: form.duration.value,
        departureDate: form.departureDate.value,
        departureLocation: form.departureLocation.value,
        destination: form.destination.value,
        price: parseFloat(form.price.value),
        contact: form.contact.value,
        details: form.details.value,
        guideName: form.guideName.value,
        guideEmail: form.guideEmail.value,
        guidePhoto: form.guidePhoto.value,
      };

      axiosSecure.put(`/packages/${editingPackage._id}`, updated)
        .then(res => {
          setSaving(false);
          if (res.data.modifiedCount > 0) {
            Swal.fire('Success!', 'Package updated successfully!', 'success');
            handlePackageUpdate(editingPackage._id, updated);
            setEditingPackage(null);
          }
        })
        .catch(err => {
          setSaving(false);
          console.error('Error updating package:', err);
          Swal.fire('Error!', 'Failed to update package.', 'error');
        });
    };

    return (
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-background border border-border rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-foreground">Edit Tour Package</h3>
            <button 
              onClick={() => setEditingPackage(null)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-2 text-foreground">Tour Name</label>
              <input 
                type="text" 
                name="tourName" 
                defaultValue={editingPackage.tourName} 
                className="w-full p-2 border border-border rounded-md bg-background text-foreground" 
                required 
              />
            </div>

            <div>
              <label className="block font-medium mb-2 text-foreground">Tour Image URL</label>
              <input 
                type="url" 
                name="image" 
                defaultValue={editingPackage.image} 
                className="w-full p-2 border border-border rounded-md bg-background text-foreground" 
                required 
              />
            </div>

            <div>
              <label className="block font-medium mb-2 text-foreground">Duration</label>
              <input 
                type="text" 
                name="duration" 
                defaultValue={editingPackage.duration} 
                className="w-full p-2 border border-border rounded-md bg-background text-foreground" 
                required 
              />
            </div>

            <div>
              <label className="block font-medium mb-2 text-foreground">Departure Date</label>
              <input 
                type="date" 
                name="departureDate" 
                defaultValue={editingPackage.departureDate} 
                className="w-full p-2 border border-border rounded-md bg-background text-foreground" 
                required 
              />
            </div>

            <div>
              <label className="block font-medium mb-2 text-foreground">Departure Location</label>
              <input 
                type="text" 
                name="departureLocation" 
                defaultValue={editingPackage.departureLocation} 
                className="w-full p-2 border border-border rounded-md bg-background text-foreground" 
                required 
              />
            </div>

            <div>
              <label className="block font-medium mb-2 text-foreground">Destination</label>
              <input 
                type="text" 
                name="destination" 
                defaultValue={editingPackage.destination} 
                className="w-full p-2 border border-border rounded-md bg-background text-foreground" 
                required 
              />
            </div>

            <div>
              <label className="block font-medium mb-2 text-foreground">Price (BDT)</label>
              <input 
                type="number" 
                name="price" 
                defaultValue={editingPackage.price} 
                className="w-full p-2 border border-border rounded-md bg-background text-foreground" 
                required 
              />
            </div>

            <div>
              <label className="block font-medium mb-2 text-foreground">Contact</label>
              <input 
                type="tel" 
                name="contact" 
                defaultValue={editingPackage.contact} 
                className="w-full p-2 border border-border rounded-md bg-background text-foreground" 
                required 
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-medium mb-2 text-foreground">Details</label>
              <textarea 
                name="details" 
                defaultValue={editingPackage.details} 
                rows="4" 
                className="w-full p-2 border border-border rounded-md bg-background text-foreground" 
                required
              />
            </div>

            <div className="md:col-span-2 border-t border-border pt-4 mt-2">
              <h3 className="text-lg font-semibold mb-3 text-foreground">Guide Information</h3>
              <div className="grid md:grid-cols-3 gap-3">
                <input 
                  type="text" 
                  name="guideName" 
                  defaultValue={editingPackage.guideName} 
                  className="w-full p-2 border border-border rounded-md bg-muted text-foreground" 
                  readOnly 
                />
                <input 
                  type="email" 
                  name="guideEmail" 
                  defaultValue={editingPackage.guideEmail} 
                  className="w-full p-2 border border-border rounded-md bg-muted text-foreground" 
                  readOnly 
                />
                <input 
                  type="url" 
                  name="guidePhoto" 
                  defaultValue={editingPackage.guidePhoto} 
                  className="w-full p-2 border border-border rounded-md bg-muted text-foreground" 
                  readOnly 
                />
              </div>
            </div>

            <div className="md:col-span-2 flex justify-center gap-4 mt-6">
              <button 
                type="submit" 
                className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button 
                type="button" 
                onClick={() => setEditingPackage(null)} 
                className="px-6 py-2 border border-border rounded-md hover:bg-muted transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
};

export default ManagePackages;