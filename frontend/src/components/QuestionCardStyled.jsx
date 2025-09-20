import React from 'react'
import { Box, VStack } from '@chakra-ui/react'
export default function QuestionCardStyled({q, selectedIndex, onSelect}){
  return (
    <Box p={4} bg='white' rounded='md' shadow='sm'>
      <div className='mb-3 text-gray-800 dark:text-gray-100'>{q.text}</div>
      <VStack align='stretch' spacing={3}>
        {q.options.map((opt,i)=> (
          <button key={i} onClick={()=>onSelect(i)} className={`p-3 text-left rounded ${selectedIndex===i ? 'ring-2 ring-blue-500' : 'border'}`}>
            {opt}
          </button>
        ))}
      </VStack>
    </Box>
  )
}
