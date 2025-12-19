import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
import { Tag } from 'lucide-react'

const App = () => {


  const users = [
    {
      img :'https://images.unsplash.com/photo-1759903553692-8220b95cabbd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      into:'',
      color:'blue',
      tag:'Satisfied'
      
    },

    {
      img :'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      into:'',
      color:'red',
      tag:'Underserved'
      
    },

    {
      img :'https://media.istockphoto.com/id/998849712/photo/overhead-view-of-young-programmer-taking-notes-in-notebook-and-using-computers-at-workplace.jpg?s=1024x1024&w=is&k=20&c=4HhHFEoAQPLxYq1IsZ7BPu-Ujc3umrif3GN1l0g8bpY=',
      into:'',
      color:'yellow',
      tag:'Underbanked'
      
    },

    {
      img :' https://images.unsplash.com/photo-1531493731235-b5c309dca387?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      into:'',
      color:'black',
      tag:'slient work'
      
    },

    {
      img:'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1184&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      color:'green',
      tag:'Gols my life'

    }
  ]

  return (
    <div >
      <Section1  users={users}/>
      <Section2/>
    </div>
  )
}

export default App
