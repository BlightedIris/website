export function ProfileComponent({ id }: { id: any }) {
    return (
        <div id="Profile" class="section">
          <h2>Profile</h2>
            {id["profile"].map((point: string, _: any) => (
              <p>{point}</p>
            ))}
        </div>
    )
}
