export const location={name:"Golden Tree Jewelry",address:"82-08 Roosevelt Ave, Jackson Heights, NY 11372, USA",phone:"+1 (929) 833-4537",hours:"Todos los días, 10:00 a. m.–8:00 p. m.",english:false};

export const phoneUrl = "tel:+" + location.phone.replace(/\D/g, "");
export const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(location.address);
