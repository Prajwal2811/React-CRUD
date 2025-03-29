import logo from './logo.svg';
import './App.css';
import { EmployeeData } from './EmployeeData';
import { useState } from 'react';
import { useEffect } from 'react';


function App() {
    const [data, setData] = useState([]);
    const [id, setId] = useState(0);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [contact, setContact] = useState('');
    const [address, setAddress] = useState('');
    const [isUpdate, setIsUpdate] = useState(false);


    useEffect(() => {
      setData(EmployeeData);
    }, []);

    const handleEdit = (id) => {
      const dt = data.filter(item => item.id === id);
      if (dt !== undefined) {
        setId(id);
        setFirstName(dt[0].firstName);
        setLastName(dt[0].lastName);
        setEmail(dt[0].email);
        setContact(dt[0].contact);
        setAddress(dt[0].address);
        setIsUpdate(true);
      }
    };
    


    const handleDelete = (id) => {
      if(id > 0){
        if(window.confirm("Are you sure you want to delete?")){
          const newData = data.filter((item) => item.id !== id);
          setData(newData);
        }
      }
    };
    
    const handleSave = (e) => {
      e.preventDefault(); // Prevent default form submission
    
      let error = '';
    
      if (!firstName) error += 'Please enter first name.\n';
      if (!lastName) error += 'Please enter last name.\n';
      if (!email) error += 'Please enter email.\n';
      if (!contact) error += 'Please enter contact.\n';
      if (!address) error += 'Please enter address.\n';
    
      if (error) {
        alert(error);
        return;
      }
    
      const dt = [...data];
      const newData = {
        id: data.length + 1, // Ensure proper ID assignment
        firstName,
        lastName,
        email,
        contact,
        address,
      };
    
      dt.push(newData);
      setData(dt);
      handleClear();
    };
    

    const handleUpdate = () => {
      const index = data.map((item) => {
        return item.id;
      }).indexOf(id);

      const dt = [...data];
        dt[index].firstName = firstName;
        dt[index].lastName = lastName;
        dt[index].email = email;
        dt[index].contact = contact;
        dt[index].address = address;

        setData(dt);
        handleClear();
    };

    const handleClear = () => {
      setId(0);
      setFirstName('');
      setLastName('');
      setEmail('');
      setContact('');
      setAddress('');
      setIsUpdate(false);
    };

  return (
    <div className="App">
      <div className='container mt-5' style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <form onSubmit={handleSave} className="row">
          <div className="col-6">
            <label className="form-label">First Name</label>
            <input type="text" className="form-control" value={firstName} placeholder='Enter First Name' onChange={(e) => setFirstName(e.target.value)} />
          </div>
          <div className="col-6">
            <label className="form-label">Last Name</label>
            <input type="text" className="form-control" value={lastName} placeholder='Enter Last Name' onChange={(e) => setLastName(e.target.value)} />
          </div>
          <div className="col-6">
            <label className="form-label">Email</label>
            <input type="text" className="form-control" value={email} placeholder='Enter Email' onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="col-6">
            <label className="form-label">Contact</label>
            <input type="text" className="form-control" value={contact} placeholder='Enter Contact' onChange={(e) => setContact(e.target.value)} />
          </div>
          <div className="col-12">
            <label className="form-label">Address</label>
            <textarea className="form-control" value={address} placeholder='Enter Address' onChange={(e) => setAddress(e.target.value)}></textarea>
          </div>
          <div className="col-12" style={{ display: 'flex', alignItems: 'center' }}>
            {!isUpdate ? 
              <button type="submit" className='btn btn-primary mx-2' style={{ marginTop: '30px' }}>Save</button> 
              : 
              <button type="button" className='btn btn-primary mx-2' style={{ marginTop: '30px' }} onClick={handleUpdate}>Update</button>
            }
            <button type="button" className='btn btn-light' style={{ marginTop: '30px' }} onClick={handleClear}>Clear</button>
          </div>
        </form>
      </div>
        
      <div className='container mt-5' style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <table className='table table-hover mt-5'>
          <thead>
            <tr>
              <th>Sr. No.</th>
              <th>Employee ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data && data.map((item, index) => {
              return (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.id}</td>
                  <td>{item.firstName}</td>
                  <td>{item.lastName}</td>
                  <td>{item.email}</td>
                  <td>{item.contact}</td>
                  <td>{item.address}</td>
                  <td>
                    <button className='btn btn-primary mx-2' onClick={() => handleEdit(item.id)}>Edit</button>

                    <button className='btn btn-danger' onClick={() => handleDelete(item.id)}>Delete</button>
                  </td>
                </tr>
              )
              }
            )}
          </tbody>
        </table>
    </div>

    </div>
  );
}

export default App;
