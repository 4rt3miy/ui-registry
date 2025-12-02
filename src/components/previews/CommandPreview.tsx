'use client';

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

export default function CommandPreview() {
  return (
    <Command className="max-w-xl">
      <CommandInput placeholder="Type a command" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            Jump to inbox
            <CommandShortcut>G I</CommandShortcut>
          </CommandItem>
          <CommandItem>
            Create document
            <CommandShortcut>Cmd N</CommandShortcut>
          </CommandItem>
          <CommandItem>
            Open shortcuts
            <CommandShortcut>?</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Teams">
          <CommandItem>Design</CommandItem>
          <CommandItem>Engineering</CommandItem>
          <CommandItem>Marketing</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
