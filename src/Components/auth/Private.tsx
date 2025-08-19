import { Login } from './Login'
import React from 'react'

type ComponentProps = {
  name: string
}

type PrivateProps = {
  isLoggedIn: boolean
  Component: React.ComponentType<ComponentProps>
}

export const Private = ({ isLoggedIn, Component }: PrivateProps) => {
  if (isLoggedIn) {
    return <Component name="Vishwas" />
  } else {
    return <Login />
  }
}
