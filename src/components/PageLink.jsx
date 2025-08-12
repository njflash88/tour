const PageLink = ({itemName, href, data}) => {
  return (
   <li className={itemName}><a href={href}>{data}</a></li>
  )
}

export default PageLink