import Link from "next/link";


export default function Home() {
  return (
   <div>
      
      <h1 className="flex justify-center items-center font-bold mt-4">Home Page</h1>
      <div className="flex gap-4 justify-center mt-4">
          <Link href='/notes'>Notes page</Link>
          <Link href='/categories'>Categories page</Link>
      </div>
    
      
   </div>
  );
}
