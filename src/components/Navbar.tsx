"use client"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { User } from "next-auth"
import { Button } from "./ui/button"


const Navbar = () => {

  const {data: session} = useSession()
  
  const user: User = session?.user as User
  return (
    <nav className="p-4 md:p6 shadow-md">
      <div className="Container mx-auto flex flex-col md:flex-row justify-between items-center">
        <a href="#" className="text-xl font-bold mb-4 md:mb-8">Mystry Message</a>
        {
          session ? (
            <>
              <span className="mr-4">
                Welcome, {user?.username || user?.email}
              </span>
              <Button className={"w-full md:w-auto"} onClick={()=>signOut()}>
                Logout
              </Button>
            </>
          ) : (
            <Link href={'/sign-in'}>
              <Button className={"w-full md:w-auto"}>Login</Button>
            </Link>
          )
        }
      </div>
    </nav>
  );
}

export default Navbar