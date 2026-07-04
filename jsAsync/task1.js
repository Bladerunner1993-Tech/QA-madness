function delayedLog(text, ms) {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(text);
        resolve();
      }, ms);
    });
  }
  
  delayedLog("Hello after 2 seconds", 2000);