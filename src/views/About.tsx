import { useEffect } from 'react';

export default function About() {
  useEffect(() => {
    document.title = 'About · Sermon Workshop';
  }, []);
  return (
    <article className="page-paper about">
      <p className="soli">Soli Deo gloria</p>
      <h1>About the workshop</h1>
      <p>
        A quiet desk for working on a passage the way a preacher does: the Bible open on one side, a yellow legal pad
        on the other. Read slowly, mark what you see, and write toward a sermon, by hand with a pen or with the keyboard.
      </p>
      <p>
        It was made for Darrell W. Johnson, who has spent a lifetime preaching from the text, and for any pastor or
        reader who wants a quiet place to do the same. Its companion is{' '}
        <a href="https://gospels.yhwh.rest/">Gospel Parallels</a>, the four Gospels side by side.
      </p>
      <h2>Where your studies are kept</h2>
      <p>
        On this device, in this browser, and nowhere else: nothing you write is sent anywhere. That also means a study
        begun on your laptop is not on your iPad, and clearing this site’s data in the browser deletes your studies. Use{' '}
        <strong>Save a copy</strong> in the menu to keep one you can open anywhere.
      </p>
      <h2>Reading offline</h2>
      <p>
        Open the workshop while connected and check the menu for <strong>Ready offline</strong> before leaving.
        This browser keeps the World English Bible, its layout and cross-references alongside the reader.
        Greek, Hebrew, comparison translations and commentaries need a connection.
      </p>
      <p>
        Browsers can remove site data when space runs low. Keep a separate file with <strong>Save my Bible and all my studies</strong>.
        You can use <strong>Open a saved copy</strong> offline on a device where the workshop is already available.
      </p>
      <h2>Paper</h2>
      <p>
        Paper styles are plain descriptions of colors, checked before use. They cannot contain code or load anything
        from the internet, so a paper style cannot see or send what you write.
      </p>
      <h2>The text</h2>
      <p>
        Scripture is from the <a href="https://worldenglish.bible/">World English Bible</a> (public domain), taken
        unchanged from <a href="https://ebible.org/">eBible.org</a>.
      </p>
      <p>
        The translations and commentaries under <strong>Compare</strong> come from the{' '}
        <a href="https://bible.helloao.org/">Free Use Bible API</a>, a chapter at a time. They are in the public domain,
        except the Tyndale Open Study Notes (© Tyndale House Publishers, CC BY-SA 4.0). Opening one asks that site for the
        chapter you are reading, so it can see which chapter that is; nothing you write goes with it.
      </p>
      <p>
        Tap a verse number to open the verse. Its cross-references come from{' '}
        <a href="https://www.openbible.info/labs/cross-references/">OpenBible.info</a> (CC BY): passages readers have linked
        to it, ranked by their votes. They are kept on this site, so opening a verse asks nothing of anyone; the
        commentaries beside them come from the Free Use Bible API, as above.
      </p>
      <p>
        An opened verse also shows its Greek or Hebrew, word by word: the SBL Greek New Testament (CC BY 4.0, Society of
        Biblical Literature and Logos) and the Westminster Leningrad Codex, with glosses and grammar from Biblica’s{' '}
        <a href="https://github.com/Clear-Bible/macula-greek/">MACULA Greek</a> and{' '}
        <a href="https://github.com/Clear-Bible/macula-hebrew/">MACULA Hebrew</a> (CC BY 4.0), the Berean glosses (public
        domain) and Cherith glosses (CC BY 4.0), and Strong’s dictionaries from{' '}
        <a href="https://github.com/openscriptures/strongs">Open Scriptures</a> (CC BY-SA). These are kept on this site
        too. The original is shown as itself, not matched word for word to the English.
      </p>
    </article>
  );
}
