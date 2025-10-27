import { useEffect, useState } from 'react'
import '../App.css'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CreateContentModal } from '../components/CreateContentModal'
import { PlusIcon } from '../icons/PlusIcon'
import { ShareIcon } from '../icons/ShareIcon'
import { Sidebar } from '../components/Sidebar'
import { useContent } from '../hooks/useContent'
import axios from 'axios'
import { BACKEND_URL } from '../config'

export function Dashboard() {
  const [modalOpen, setModalOpen]= useState(false);
  const {contents, refresh}= useContent();

  useEffect(()=>{
    refresh();
  },[modalOpen])

  return (
    <>
      <div >
        <Sidebar/>
        <div className='ml-72 bg-gray-100 min-h-screen w-screen p-2 border-2'>
        <CreateContentModal open={modalOpen} onClose={()=>{setModalOpen(false)}}/>
        <div className='flex justify-end gap-4  '>
        <Button variant='primary' text='Add Contents' startIcon={<PlusIcon/>} onClick={()=>setModalOpen(true)} />
        <Button variant='secondary' text='Share Brain' startIcon={<ShareIcon/>} onClick={async ()=>{
          const response= await axios.post(`${BACKEND_URL}/api/v1/brain/share`,{
            share: true
          },{
            headers:{
              "Authorization": localStorage.getItem("token")
            }
          });
          const shareURL= `http:localhost:5173/share/${response.data.hash}`
        }}/>
        </div>
        <div className='flex flex-wrap gap-3 '>
          {JSON.stringify(contents)}
        {contents.map(({type, link, title})=> <Card 
        title={title} 
        type={type} 
        link={link} 
        />)}

        <Card type='twitter' link='https://x.com/Anubhavhing/status/1947193249241944150' title='Tweet' />
        
        </div>
      </div>
      </div>
    </>
  )
}


