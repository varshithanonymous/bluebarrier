"use client";
import React from 'react';

export default function Page() {
  const [scrolled, setScrolled] = React.useState(false);
  const [formData, setFormData] = React.useState({"name": "", "email": "", "organization": "", "message": ""});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const { submitForm } = await import('../lib/supabase');
      await submitForm(formData);
      setSubmitStatus('success');
      setFormData({"name": "", "email": "", "organization": "", "message": ""});
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="min-h-screen">
      <nav className={`fixed top-0 w-full backdrop-blur-lg z-50 transition-all ${scrolled ? 'py-3 shadow-lg' : 'py-4'}`} 
           style={{background: '#F2F9FCdd', borderBottom: '1px solid #002B5C33'}}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold" style={{color: '#002B5C'}}>
            BlueBarrier
          </h1>
          <button className="px-6 py-2 rounded-lg font-semibold hover:scale-105 transition"
                  style={{background: '#002B5C'}}>
            Get Started
          </button>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{background: 'radial-gradient(circle at 50% 50%, #002B5C 0%, transparent 50%)'}}>
        </div>
      </div>
      <div className="relative z-10">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
          Welcome
        </h1>
        <p className="text-2xl opacity-90 mb-10 max-w-3xl mx-auto">
          
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="px-10 py-4 text-xl font-bold rounded-xl hover:scale-105 transition shadow-lg" 
                  style={{background: '#002B5C'}}>
            Get Started
          </button>
          <button className="px-10 py-4 text-xl font-semibold rounded-xl border-2 hover:scale-105 transition" 
                  style={{borderColor: '#002B5C'}}>
            Learn More
          </button>
        </div>
      </div>
    </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-xl text-center opacity-80 mb-12">Let's start a conversation</p>
          <div className="rounded-2xl p-10 shadow-2xl" 
               style={{background: '#F2F9FC', 
                       border: '1px solid #002B5C33'}}>
            <form onSubmit={{handleSubmit}} className="space-y-6">
      <div>
              <label className="block mb-2 font-semibold">Full Name *</label>
              <input 
                type="text"
                name="name"
                required
                value={{formData.name}}
                onChange={{handleChange}}
                className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-20 border focus:border-opacity-100 transition"
                style={{borderColor: '#002B5C55'}}
                placeholder="Enter your name"
              />
            </div>
<div>
              <label className="block mb-2 font-semibold">Email Address *</label>
              <input 
                type="email"
                name="email"
                required
                value={{formData.email}}
                onChange={{handleChange}}
                className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-20 border focus:border-opacity-100 transition"
                style={{borderColor: '#002B5C55'}}
                placeholder="Enter your email"
              />
            </div>
<div>
              <label className="block mb-2 font-semibold">Organization / Company Name</label>
              <input 
                type="text"
                name="organization"
                
                value={{formData.organization}}
                onChange={{handleChange}}
                className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-20 border focus:border-opacity-100 transition"
                style={{borderColor: '#002B5C55'}}
                placeholder="Enter organization name"
              />
            </div>
<div>
              <label className="block mb-2 font-semibold">Message *</label>
              <textarea 
                name="message"
                required
                value={{formData.message}}
                onChange={{handleChange}}
                rows="4"
                className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-20 border focus:border-opacity-100 transition"
                style={{borderColor: '#002B5C55'}}
                placeholder="Write your message here..."
              />
            </div>
      
      {{submitStatus === 'success' && (
        <div className="rounded-lg p-4 text-center font-semibold" 
             style={{background: '#10b981', color: 'white'}}>
          ✓ Message sent successfully!
        </div>
      )}}
      
      {{submitStatus === 'error' && (
        <div className="rounded-lg p-4 text-center font-semibold" 
             style={{background: '#ef4444', color: 'white'}}>
          ✗ Error. Please try again.
        </div>
      )}}
      
      <button 
        type="submit" 
        disabled={{isSubmitting}}
        className="w-full rounded-lg px-8 py-4 font-bold disabled:opacity-50 hover:scale-105 transition"
        style={{background: '#002B5C'}}>
        {{isSubmitting ? 'Submitting...' : 'Submit'}}
      </button>
    </form>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t" style={{borderColor: '#002B5C33'}}>
        <div className="max-w-6xl mx-auto px-6 text-center opacity-70">
          <p>© 2024 BlueBarrier • Powered by AI</p>
        </div>
      </footer>
    </div>
  );
}