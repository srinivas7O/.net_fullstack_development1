/** Multiple inheritance is modeled with two interfaces in TypeScript. */
interface Camera {
  takePhoto(): void;
  recordVideo(): void;
}

interface MusicPlayer {
  playMusic(): void;
  stopMusic(): void;
}

class SmartPhone implements Camera, MusicPlayer {
  constructor(public brand: string) {}

  takePhoto(): void {
    console.log(`${this.brand} smartphone took a photo.`);
  }

  recordVideo(): void {
    console.log(`${this.brand} smartphone is recording video.`);
  }

  playMusic(): void {
    console.log(`${this.brand} smartphone is playing music.`);
  }

  stopMusic(): void {
    console.log("Music playback stopped.");
  }
}

const phone = new SmartPhone("Pixel");
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();
