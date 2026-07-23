import Links from "./Links";



const navigationData = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];
const Navbar = () => {
  return (
    <nav>

<ul className="flex">
        {
            navigationData.map(route=><Links  key={route.id } route={route}></Links>)
        }
      
</ul>

      {/* <ul className="flex ">
      {
        navigationData.map(route=> <li className="mr-10"><a hrf='{route.path}'>{route.name}</a> </li>)
      }
      </ul> */}


      
      {/* <ul className="flex">
          <li className="mr-10"><a hrf='/'>Home</a> </li>
          <li className="mr-10"><a hrf='/about'>About</a> </li>
          <li className="mr-10"><a hrf='/blog'>Blog</a> </li>

       
      </ul> */}
    </nav>
  )
}

export default Navbar
