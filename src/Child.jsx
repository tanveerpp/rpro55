import React from 'react'
class Child extends React.Component
{
  render()
  {
    return <h1>Child is running</h1>
  }
  componentWillUnmount()
  {
    console.log('component will unmount is running')
  }
}
export default Child