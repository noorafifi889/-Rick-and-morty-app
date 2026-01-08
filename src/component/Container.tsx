import React from "react"

type ContainerProps = {
  children: React.ReactNode
}

const Container = ({ children }: ContainerProps) => {
  return (
    <div className="max-w-[1200px] mx-auto px-5  flex items-center justify-center m-auto">
      {children}
    </div>
  )
}

export default Container
