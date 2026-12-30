/** Save the checkmark before leaving; secondary rewards must not delay navigation. */
export async function returnPreKAfterSave(save: () => Promise<void>, returnToLevels: () => void): Promise<void> {
  try {
    await save();
  } finally {
    returnToLevels();
  }
}