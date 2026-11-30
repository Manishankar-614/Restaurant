// Sound engine disabled as requested by user
class SoundEngine {
  public toggleHearth(): boolean {
    return false;
  }
  public getHearthStatus(): boolean {
    return false;
  }
  public playChime(): void {}
  public playClick(): void {}
  public playSizzle(): void {}
}

export const sound = new SoundEngine();
