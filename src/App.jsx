import { useState } from 'react'
import './App.css'
import Button from '@mui/material/Button';
import axios from 'axios'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';



function App() {
  const [users, setUser] = useState([])
  const [formDetails, setFormDetails] = useState({
    name: '',
    address: '',
    contact: '',
    
  })
  console.log(users)

  const handleInputChange = (e)=>{
    const {name,value} = e.target
    setFormDetails((prev)=>{
      return{
        ...prev , [name] : value
      }
    })
  }

  const handleUser = async () => {
    const response = await axios({
      url: '/user',
      method: 'get',
      baseURL: 'https://69ea2f1915c7e2d512697401.mockapi.io'
    })

    setUser(() => {
      return (
        response.data
      )
    })

  }

  const postData = async()=>{
      const response = await axios({
        method : 'post',
        url : './user',
        baseURL : 'https://69ea2f1915c7e2d512697401.mockapi.io',
        data : formDetails,
      })
      handleUser();
      setFormDetails({
        name: '',
    address: '',
    contact: '',
    
      })
  }
  console.log(formDetails)
  
  return (
    <>
      <div >
<div className='flex flex-row gap-5  mt-4 justify-center flex-wrap'>
          <input type="text" className='bg-gray-300 p-3 py-4 ' placeholder='Enter Name' onChange={handleInputChange}  value={formDetails.name}   name='name'/>
        <input type="text" className='bg-gray-300 p-3 py-4 ' placeholder='Enter Address' onChange={handleInputChange} value={formDetails.address}   name='address' />
        <input type="number" className='bg-gray-300 p-3 py-4 ' placeholder='Enter Mobile Number' onChange={handleInputChange} value={formDetails.contact}   name='contact'/>
        {/* <input type="file" className='bg-red-700 p-3 py-4 ' placeholder='select Picture' onChange={handleInputChange} value={formDetails.image}   name='image' /> */}
        <Button variant="contained" onClick={postData} >ADD</Button>

</div>
        <div className="bg-white p-6">
        </div>
       
        <div  className='mt-50 flex flex-wrap'>

          {users.map((userDetails) => {

            return (
              <div key={userDetails.id} className='p-10  flex flex-col flex-wrap h-70 w-70 pb-5 '>
                <Card sx={{ maxWidth: 345 }}>
                  <CardActionArea>
                    <CardMedia className='object-fit: cover'
                      component="img"
                      height="140"
                      image={userDetails.image}
                      alt="green iguana"
                    />
                    <CardContent>
                      <Typography gutterBottom variant="h5" component="div">
                        Lizard
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {userDetails.address} {userDetails.contact}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </div>
            )
          })
          }

        </div>
      </div>
    </>
  )
}

export default App
