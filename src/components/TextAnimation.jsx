import { useState, useEffect } from "react";

export default function TextAnimation() {
  const words = ["Web Developer", "Competitive Programmer", "Technical Writer"];
  const [index, setIndex] = useState(0); // current word index
  const [subIndex, setSubIndex] = useState(0); // current letter index
  const [deleting, setDeleting] = useState(false); // typing or deleting
  const [blink, setBlink] = useState(true); // cursor blink

  useEffect(() => {
    // Blink cursor
    const blinkInterval = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    if (index === words.length) return;

    // typing speed
    const typingSpeed = deleting ? 50 : 150;

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));

      // Word typed completely
      if (!deleting && subIndex === words[index].length) {
        setTimeout(() => setDeleting(true), 1000); // wait before deleting
      }

      // Word deleted completely
      if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % words.length); // next word
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting]);

  return (
    <>
      <div className="text-center font-nunito">
        <h2>Hello, It's Me</h2>
        <h2>Deepanker Tiwari</h2>
        <h1 className="text-4xl font-bold text-white">
          I'm a{" "}
          <span className="text-blue-500">
            {words[index].substring(0, subIndex)}
            <span className="ml-1">{blink ? "|" : " "}</span>
          </span>
        </h1>
        <h2>Follow Me On</h2>
      </div>
    </>

  );
}
