import { Button } from '@/components/Buttons';
import { Input } from '@/components/Input';
import { Textarea } from '@/components/Textarea';
export default async function Dashboard() {
  return (
    <div className="border-red-500 border-2 h-screen flex justify-center items-center">
        <form className="w-full max-w-md grid gap-4">
        <h1 className="text-center text-xl">create APP</h1>
        <Input name="name" placeholder="App name" />
        <Textarea name="description" placeholder="Description"></Textarea>
        <Button type="submit">Submit</Button>
      </form>
    </div>
  );
}