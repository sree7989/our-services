interface Props {
  selectedService: string | null;
}

export default function DynamicForm({ selectedService }: Props) {
  if (!selectedService) return null;

  return (
    <div className="text-center mt-6">
      Selected: {selectedService}
    </div>
  );
}
