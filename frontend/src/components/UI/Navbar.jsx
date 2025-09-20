import React from 'react'
import { HStack, Avatar, IconButton, useColorMode } from '@chakra-ui/react'
import { MoonIcon, SunIcon } from '@chakra-ui/icons'

export default function Navbar({user}){
  const { colorMode, toggleColorMode } = useColorMode()
  return (
    <div className="w-full bg-white dark:bg-gray-800 shadow-sm">
      <div className="container flex items-center justify-between">
        <h1 className="text-xl font-semibold">CyberLearn</h1>
        <div className="flex items-center gap-3">
          <button onClick={toggleColorMode} className="p-2 rounded">{colorMode==='light' ? <MoonIcon/> : <SunIcon/>}</button>
          <Avatar name={user?.first_name} src={user?.avatar_url} size='sm' />
        </div>
      </div>
    </div>
  )
}
