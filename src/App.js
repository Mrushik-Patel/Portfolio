import React from 'react'
import Navbar from './component/navbar'
import Hero from './component/hero'
import Project from './component/project'
import Skill from './component/skill'
import Aboutme from './component/aboutme'
import Process from './component/Process'

import Getintouch from './component/getintouch'
import Footer from './component/footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero/>
      <Project/>
      <Skill/>
      <Process/>
      <Aboutme/>
      <Getintouch/>
      <Footer/>
    </div>
  )
}

export default App;
