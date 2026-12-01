import { ArrowRight, Check, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <main className="page-main container contact-page">
      <div className="contact-heading"><p className="eyebrow">WE'RE ALL EARS</p><h1>Have a little <em>something</em><br />on your mind?</h1><p>Product question, kind thought, or just a hello — we’d love to hear it.</p></div>
      <div className="contact-layout">
        <div className="contact-aside">
          <div className="contact-aside-art"><span>✳</span><p>Good things<br />start with<br /><em>a hello.</em></p></div>
          <div className="contact-detail"><Mail size={18} /><div><span className="eyebrow">DROP US A NOTE</span><p>hello@shopnest.example</p></div></div>
          <div className="contact-detail"><MapPin size={18} /><div><span className="eyebrow">WHERE WE ARE</span><p>Somewhere nice, everywhere online.</p></div></div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Write us a note</h2>
          <label>Your name<input name="name" type="text" placeholder="What should we call you?" required /></label>
          <label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label>
          <label>What’s on your mind?<textarea name="message" rows="5" placeholder="Don't be shy…" required /></label>
          {sent && <p className="form-success" role="status"><Check size={17} /> Thanks for saying hello! This demo form isn’t connected to email yet.</p>}
          <button className="button button-dark" type="submit">{sent ? "Send another note" : "Send your note"} <Send size={16} /></button>
          <p className="form-footnote">We usually write back within a couple of business days. <ArrowRight size={13} /></p>
        </form>
      </div>
    </main>
  );
}
