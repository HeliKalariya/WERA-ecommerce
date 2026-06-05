
const NewsletterBox = () => {

    const onSubmitHandler =() => {
        event.preventDefault();
    }
  return (
    <div className="text-center py-20 bg-[#ebebeb] relative z-10">
        <p className="text-2xl font-medium text-gray-800">Subscribe now & get 20% off</p>
        <p className="text-gray-400 mt-3">
        Enter your email below to be the first to know about new collections and product launches.        </p>
        <form onSubmit={onSubmitHandler} className="w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3 ">
            <input className="w-full sm:flex-1 outline-none" type="email" placeholder="Enter your email" required/>
            <button type='submit' className="bg-black text-white text-xs px-10 py-4">SUBSCRIBE</button>
        </form>
      
    </div>
  )
}

export default NewsletterBox

