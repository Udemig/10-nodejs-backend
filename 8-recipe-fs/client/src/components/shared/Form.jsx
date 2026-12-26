import { useState } from "react";
import { inputs } from "../../utils/constants";
import Field from "./Field";
import ReactSelect from "react-select/creatable";
import { Link } from "react-router-dom";

const Form = ({ isPending, mutate, recipeData }) => {
  const [ingredients, setIngredients] = useState(recipeData?.ingredients || []);

  const handleSubmit = (e) => {
    e.preventDefault();

    // formdaki verilere eriş
    const data = Object.fromEntries(new FormData(e.target).entries());

    // select alanındaki malzemeleri ekle
    data.ingredients = ingredients;

    // tarif adımlarında her satırı baz alarak diziye çevir
    data.instructions = data.instructions.split("\n").filter((i) => i.trim());

    // time değerine number'a çevir
    data.time = Number(data.time);

    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      {inputs.map((i) => (
        <Field key={i.name} label={i.label}>
          <input
            required
            type={i.type || "text"}
            name={i.name}
            placeholder={i.placeholder}
            className="input"
            defaultValue={recipeData?.[i.name]}
          />
        </Field>
      ))}

      <Field label="Malzemeler">
        <ReactSelect
          isMulti
          classNamePrefix="select"
          placeholder="Malzeme yazıp enter'a basın"
          value={ingredients.map((i) => ({ label: i, value: i }))}
          onChange={(options) => setIngredients(options.map((i) => i.value))}
        />
      </Field>

      <Field label="Tarif Adımları (her satıra bir adım)">
        <textarea
          required
          name="instructions"
          className="input"
          placeholder="Her adımı yeni satıra yazınız"
          defaultValue={recipeData?.instructions.join("\n")}
        />
      </Field>

      <Field label="Sunum Önerisi">
        <textarea
          name="serving"
          className="input"
          placeholder="Servis için önerileriniz"
          defaultValue={recipeData?.serving}
        />
      </Field>

      <div className="form-actions">
        <Link to="/" className="btn btn-light">
          İptal
        </Link>

        <button disabled={isPending} type="submit" className="btn">
          Kaydet
        </button>
      </div>
    </form>
  );
};

export default Form;
