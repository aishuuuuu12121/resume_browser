import { Box, Divider, Paper, Typography } from '@mui/material'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { FaCloudDownloadAlt } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Edit from '../components/Edit';
import html2canvas from 'html2canvas';
import {jsPDF} from "jspdf";
import {addDownloadHistoryAPI} from '../services/allAPI'



function Preview({userInput , finish,resumeId ,setUserInput}) {
  console.log(resumeId);
 const[downloadStatus,setDownloadStatus]=useState(false)
  const downloadCV =async() =>{
    // get ele to create screenshot
    const input = document.getElementById('result')
    const canvas = await html2canvas(input,{scale:2})
    const imgUrl = canvas.toDataURL('image/png')

    // jsPdf
    const pdf = new jsPDF()
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = pdf.internal.pageSize.getHeight()
    pdf.addImage(imgUrl,'PNG',0,0,pdfWidth,pdfHeight)
    pdf.save('resume.pdf')

    // getTimeDate
    const localTimeDate = new Date()
    const timestamp = `${localTimeDate.toLocaleDateString()},${localTimeDate.toLocaleTimeString()}`

    // addhistory

    try{
      const result=await addDownloadHistoryAPI({...userInput,timestamp,imgUrl})
      console.log(result);
      setDownloadStatus(true)
      
    }catch(err){
      console.log(err);
      
    }

  }
  
  return (
    <div style={{marginTop:"100px"}}>

      {userInput.personalDetails.name!=""&&
      <div className='flex-column'>

          {finish&& <div className="d-flex flex-wrap justify-content-center align-items-center">
        {/* download */}
        <button className='btn text-primary fs-2' onClick={downloadCV}><FaCloudDownloadAlt /></button>
        {/*edit  */}
        <div><Edit resumeId={resumeId} setUpdateResume={setUserInput}/></div> 

        {/* history */}
        { downloadStatus&&<>
        <Link to={'/history'} className='btn text-primary fs-2'><FaHistory /></Link>
        </>}

        {/* back */}
        <Link to={'/resume-generator'} className='btn text-primary fs-2'>BACK</Link>
      </div>}
      <Box style={{marginTop:'100px'}}>
        <Paper elevation={5} id='result'>
          <Typography variant='h4' align='center' component='h2'>
            <h2>Name : {userInput.personalDetails.name}</h2>
          </Typography>
          <Typography variant='h4' align='center' color='blue'>
           <p>Job Title :{userInput.personalDetails.jobTitle}</p>
          </Typography>
          <Typography variant='h4' align='center'>
           {userInput.personalDetails.email} |{userInput.personalDetails.location}|{userInput.personalDetails.phone}
          </Typography>
          <Typography variant='h4' align='center' mb={4}>
           <Link href="" target="_blank">Github</Link>
           <Link href="" target="_blank">Linkedin</Link>
           <Link href="" target="_blank">Portfolio</Link>
          </Typography>
          <Divider>Summary</Divider>
          <Typography mb={3}>
            <p className='text-start'>
              {userInput.summary}
            </p>
          </Typography>
          <Divider>Education</Divider>
          <h5>{userInput.education.course}</h5>
          <p><span>{userInput.education.college}</span> | <span>{userInput.education.university}</span> |
          <span>{userInput.education.year}</span></p>
          <Typography variant='h6' align='center'></Typography>
          <Typography variant='body2' align='center' mb={4}></Typography>
          <Divider>Professional Experience</Divider>
          <Typography variant='h6' align='center'>
          <h5>{userInput.experience.job}</h5>
          <p><span>{userInput.experience.company}</span> | <span>{userInput.experience.location}</span> |
          <span>{userInput.experience.duration}</span></p>
          </Typography>
          <Divider>Skills</Divider>

          
         <Stack spacing={2} direction="row" sx={{flexWrap:'wrap',gap:'10px', padding:'10px'}}>
          {
            userInput.skills.map(skill=>(
              <Button variant='contained'>{skill}</Button>
            ))
          }

         </Stack>
        </Paper>
      </Box>
      </div>}

    </div>
  )
}

export default Preview
