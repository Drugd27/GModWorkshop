
import AddonsData from "../addons.json";

export default function Browse({ query, type, invertHue}) {
    const addons = AddonsData.addons;

    const filteredAddons = addons.filter((addon) =>
        addon.name.toLowerCase().includes(query.toLowerCase())  &&
        (!type || addon.type === type)

    );

    return (
        <section className="browser">
            <div className="row">
                {filteredAddons.map((addon) => (
                    <div className="col-sm-3" key={addon.id}>
                        <div className="addon-card">
                            <img src={addon.thumbnail} alt={addon.name} style={{"filter":`hue-rotate(${invertHue}deg)`}} />
                            <h5>{addon.name}</h5>
                            <p><b>Autor: </b> {addon.author}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
