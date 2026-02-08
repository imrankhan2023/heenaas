$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_reset = $("#reset");

  envelope.click(function () {
    open();
  });
  btn_open.click(function () {
    open();
  });
  btn_reset.click(function () {
    close();
  });

  function open() {
    envelope.addClass("open").removeClass("close");
  }
  function close() {
    envelope.addClass("close").removeClass("open");
  }

  // Function to create a floating rose
  function createFloatingRose() {
    const rose = $('<div class="floating-rose"></div>');
    const size = Math.random() * 20 + 10; // Random size between 10px and 30px

    // Set random position and size
    rose.css({
      width: `${size}px`,
      height: `${size}px`,
      left: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 5 + 5}s`, // Random duration between 5s and 10s
      animationDelay: `${Math.random() * 5}s`, // Random delay up to 5s
    });

    // Append to body and remove after animation ends
    $('body').append(rose);
    setTimeout(() => rose.remove(), 10000); // Remove after 10 seconds
  }

  // Generate multiple floating roses at intervals
  setInterval(() => {
    for (let i = 0; i < 5; i++) { // Add 5 roses every interval
      createFloatingRose();
    }
  }, 1000); // Interval of 1 second
});
