export interface ICommandLine {
  currentDirectory: string;
  command: string;
  inputWidth: number;
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;

  onEnter: () => void;
  onClear: () => void;
  onAutocomplete: () => void;
}
