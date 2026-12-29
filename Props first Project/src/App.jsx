import React from 'react'
import Card from './Component/Card'

function App() {
const jobs = [
  {
    brandLogo: "https://cdn.simpleicons.org/google",
    companyName: "Google",
    postTime: "5 days ago",
    jobRole: "Frontend Developer",
    tag: "Full Time",
    pay: "$45 - $65/hr",
    tag2: "Junior Level",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://cdn.simpleicons.org/meta",
    companyName: "Meta",
    postTime: "2 days ago",
    jobRole: "React Developer",
    tag: "Full Time",
    pay: "$50 - $75/hr",
    tag2: "Mid Level",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://cdn.simpleicons.org/amazon",
    companyName: "Amazon",
    postTime: "1 week ago",
    jobRole: "Backend Developer",
    tag: "Full Time",
    pay: "$40 - $60/hr",
    tag2: "Junior Level",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://cdn.simpleicons.org/apple",
    companyName: "Apple",
    postTime: "3 days ago",
    jobRole: "Software Engineer",
    tag: "Full Time",
    pay: "$55 - $80/hr",
    tag2: "Senior Level",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://cdn.simpleicons.org/netflix",
    companyName: "Netflix",
    postTime: "10 weeks ago",
    jobRole: "Full Stack Developer",
    tag: "Full Time",
    pay: "$60 - $90/hr",
    tag2: "Senior Level",
    location: "Remote, India"
  },
  {
    brandLogo: "https://cdn.simpleicons.org/microsoft",
    companyName: "Microsoft",
    postTime: "4 days ago",
    jobRole: "Cloud Engineer",
    tag: "Full Time",
    pay: "$45 - $70/hr",
    tag2: "Mid Level",
    location: "Noida, India"
  },
  {
    brandLogo: "https://cdn.simpleicons.org/nvidia",
    companyName: "NVIDIA",
    postTime: "6 days ago",
    jobRole: "AI/ML Engineer",
    tag: "Full Time",
    pay: "$55 - $85/hr",
    tag2: "Junior Level",
    location: "Pune, India"
  },
  {
    brandLogo: "https://cdn.simpleicons.org/adobe",
    companyName: "Adobe",
    postTime: "2 weeks ago",
    jobRole: "UI/UX Developer",
    tag: "Part Time",
    pay: "$35 - $55/hr",
    tag2: "Mid Level",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://cdn.simpleicons.org/salesforce",
    companyName: "Salesforce",
    postTime: "10 days ago",
    jobRole: "MERN Stack Developer",
    tag: "Full Time",
    pay: "$40 - $65/hr",
    tag2: "Junior Level",
    location: "Gurgaon, India"
  }
];

  return(
    <div className='Parent'>
     {jobs.map(function(elem ,idx){
      return <div key={idx}>
       <Card company={elem.companyName} logo={elem.brandLogo} Time={elem.postTime} Job={elem.jobRole} pay={elem.pay} location={elem.location}  />
       </div>
     })}
    </div>
  )
}

export default App
