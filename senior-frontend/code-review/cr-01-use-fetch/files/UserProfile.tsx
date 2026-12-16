import { useFetch } from '../hooks/useFetch';
import { Spinner } from '../ui/Spinner';

export function UserProfile({ userId }: { userId: string }) {
  const { data, loading } = useFetch(`/api/users/${userId}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });

  if (loading) return <Spinner />;

  return (
    <section className="profile">
      <img src={data.avatarUrl} className="avatar" />
      <h2>{data.name}</h2>
      <p>{data.bio}</p>
      <p>{data.followers} followers</p>
    </section>
  );
}
