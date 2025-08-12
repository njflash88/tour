const Service = ({icon, title, info}) => {
  return (
   <div className="services-title">
         <i className={icon}></i>
         <h3>{title}</h3>
         <p>{info}</p>
   </div>
  );
};

export default Service;
