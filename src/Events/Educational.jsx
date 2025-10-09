import React, { useEffect, useState } from 'react';
import LoadingPage from '../components/LoadingPage';


function Educational() {

  const [isLoading, setIsLoading] = useState(true);
  
      useEffect(() => {
          // Simulate a loading delay (e.g., fetching data)
          const timer = setTimeout(() => {
              setIsLoading(false);
          }, 1000); // 3 seconds
  
          // Cleanup the timeout when component unmounts
          return () => clearTimeout(timer);
      }, []);

      useEffect(() => {
        const elements = document.querySelectorAll(".animate-left, .animate-right");
        if (elements.length === 0) return; // ถ้าไม่มี element ให้หยุด
      
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("show");
              observer.unobserve(entry.target); // เล่นครั้งเดียว
            }
          });
        }, { threshold: 0.2 });
      
        elements.forEach((el) => observer.observe(el));
      
        return () => observer.disconnect();
      }, [isLoading]); // ให้รันหลังจากโหลดเสร็จ
  return (
    <>
      {isLoading ?(
        <LoadingPage/>
      ):(
        <div className='containerEducation'>
          
        </div>
      )}
    </>
  )
}

export default Educational