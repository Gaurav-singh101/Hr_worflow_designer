import { KeyValuePair } from "../../types/workflow";
import { Button } from "./Button";
import { Input } from "./Input";
import { Trash2 } from "lucide-react";
import { v4 as uuidv4 } from "uuid";

interface KeyValueEditorProps {
  pairs: KeyValuePair[];
  onChange: (pairs: KeyValuePair[]) => void;
}

export function KeyValueEditor({ pairs, onChange }: KeyValueEditorProps) {
  const handleKeyChange = (id: string, key: string) => {
    onChange(pairs.map((p) => (p.id === id ? { ...p, key } : p)));
  };

  const handleValueChange = (id: string, value: string) => {
    onChange(pairs.map((p) => (p.id === id ? { ...p, value } : p)));
  };

  const handleDelete = (id: string) => {
    onChange(pairs.filter((p) => p.id !== id));
  };

  const handleAddField = () => {
    onChange([...pairs, { id: uuidv4(), key: "", value: "" }]);
  };

  return (
    <div className="space-y-2">
      {pairs.map((pair) => (
        <div key={pair.id} className="flex gap-2">
          <Input
            placeholder="Key"
            value={pair.key}
            onChange={(e) => handleKeyChange(pair.id, e.target.value)}
            className="flex-1"
          />
          <Input
            placeholder="Value"
            value={pair.value}
            onChange={(e) => handleValueChange(pair.id, e.target.value)}
            className="flex-1"
          />
          <Button
            variant="danger"
            size="sm"
            onClick={() => handleDelete(pair.id)}
            className="p-2"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      ))}
      <Button
        variant="secondary"
        size="sm"
        onClick={handleAddField}
        className="w-full"
      >
        + Add Field
      </Button>
    </div>
  );
}
